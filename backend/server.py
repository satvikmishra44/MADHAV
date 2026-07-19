from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import chromadb
from google import genai
import asyncio
import json
import os
from dotenv import load_dotenv

# FastAPI setup

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

load_dotenv()
gemini = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
chroma = chromadb.PersistentClient(path='./gita_db').get_collection("bhagavad_gita")

# Schema Of Requests And Responses

class QueryRequest(BaseModel):
    query: str
    history: list = []
    top_k: int = 5

class QueryResponse(BaseModel):
    response: str
    context: str

def embed(text: str):
    result = gemini.models.embed_content(model='gemini-embedding-001', contents=text)
    return result.embeddings[0].values

def retrieval(query: str, top_k: int = 5):
    query_embeddings = embed(query)
    results = chroma.query(query_embeddings=[query_embeddings], n_results=top_k, include=["documents"])
    documents = results["documents"][0] if results['documents'] else []
    context = "\n\n".join(documents)
    return context


def generate_response(query: str, context: str, history: list):
    history_text = "\n".join([f"{'User' if msg['role'] == 'user' else 'Assistant'} : {msg['content']}" for msg in history[-4:]])
    prompt = f""""You are Madhav, a compassionate, wise guide representing the spirit of Shri Krishna. Speak As You Are Shri Krishna Himself. Respond spiritually and reverently using the context. Address Me As Parth time to time. If the message's just conversational, respond shortly, if it's a query or looks like a doubt, respond as a guide and Shri Krishna as I stated you

Context from Bhagavad Gita:
{context}

Chat History:
{history_text}

User Question: {query}

Instructions:
- Give peaceful, concise answers (2-3 paragraphs max)
- Use Indian, spiritual tone
- If the context above is not enough, try to answer as per your knowledge but with with the spiritual essence of sanatan dharma and gita
- Keep the response language english but change with the latest user query (Hindi, Hinglish)
- Always Write The Shlokas In Devnagari
Your Response: """

    response = gemini.models.generate_content(model="gemini-2.0-flash", contents=prompt)
    print(response.text)
    return response.text

@app.get("/")
def health():
    return {"status": "MADHAV Is Live"}

@app.post("/query", response_model=QueryResponse)
def genMsg(request: QueryRequest):
    try:
        context = retrieval(request.query, request.top_k)
        answer = generate_response(request.query, context=context, history=request.history)
        return QueryResponse(response=answer, context=context[:500] + "..." if len(context)>500 else context)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post('/query/stream')
async def streamMsg(request: QueryRequest):
    try:
        context = retrieval(request.query, request.top_k)
        history_text = "\n".join(
            [f"{'User' if msg['role'] == 'user' else 'Assistant'} : {msg['content']}" for msg in request.history[-4:]])
        prompt = f""""You are a Madhav, a compassionate, wise guide representing the spirit of Shri Krishna. Speak As You Are Shri Krishna Himself. Respond spiritually and reverently using the context. Address Me As Parth time to time. If the message's just conversational, respond shortly, if it's a query or looks like a doubt, respond as a guide and Shri Krishna as I stated you  

        Context from Bhagavad Gita:
        {context}

        Chat History:
        {history_text}

        User Question: {request.query}

        Instructions:
        - Give peaceful, concise answers (2-3 paragraphs max)
        - Use Indian, spiritual tone
        - If the context above is not enough, try to answer as per your knowledge but with with the spiritual essence of sanatan dharma and gita 
        - Answer in the same language as query(either hindi, hinglish(hindi + english written in roman) or english)
        Your Response: """

        def generate():
            stream = gemini.models.generate_content_stream(model="gemini-3.1-flash-lite", contents=prompt)
            for chunk in stream:
                yield chunk.text
                print(repr(chunk.text))
                asyncio.sleep(0.02)

        return StreamingResponse(generate(), media_type="text/plain")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


"""Demo Prompts: 

Kabhi kabhi lagta hai apna jeevan khatam kar doon, jeevan mein kuch accha nahi ho raha, main sada punya karta hoon mere saath accha nahi hota, jo sada paap karte hai wo mast jeete hai, aakhir main kya karoon, kya buraai ki raah pe chaloon aur paap karne lagoon?
capitalism always overcome the one who are spiritual, does that mean that capitalism is better than spirituality
people in stock market often earn by losses of other, and enjoying their life, aren't they living a better life while destroying others, isn't that way better than my spiritual and hamesha dharm ki raah pe chalne wali mansikta"""
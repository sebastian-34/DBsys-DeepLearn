from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI
from langchain_text_splitters import RecursiveCharacterTextSplitter

app = FastAPI()

with open("C:\\Programs\\DBsys_DeepLearn\\chromadb\\app2\\sample.txt") as f:
    text = f.read()

splitter = RecursiveCharacterTextSplitter(
    chunk_size=200,
    chunk_overlap=20
)

result = splitter.split_text(text)
    
@app.get('/chunker')
def get_chunk_text():
    chunk_list = []
    for chunk in result:
        dictionary = {
            "chunk": chunk,
            "length": len(chunk)
        }
        chunk_list.append(dictionary)
    return chunk_list

app.mount("/", StaticFiles(directory="C:\\Programs\\DBsys_DeepLearn\\chromadb\\app2\\static", html=True), name="static")
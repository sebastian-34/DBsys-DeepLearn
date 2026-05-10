from langchain_text_splitters import RecursiveCharacterTextSplitter

with open("C:\\Programs\\DBsys_DeepLearn\\chromadb\\app2\\sample.txt") as f:
    text = f.read()

splitter = RecursiveCharacterTextSplitter(
    chunk_size=200,
    chunk_overlap=20
)

result = splitter.split_text(text)

print(result)

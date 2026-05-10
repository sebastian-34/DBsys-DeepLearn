import torch  
import torch.nn as nn
import re

nn.Embedding(27, 2)

vocab = [" ", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]

def normalize(text):
    text = text.lower()
    new_text = ""
    for char in text:
        if char in vocab:
            new_text = new_text + char 
        else:
            new_text = new_text + " "
            
    new_text = re.sub(r'\s+', ' ', new_text)
    return(new_text)

vocab_lookup = {}

for i in range(27):
    vocab_lookup[vocab[i]] = {'id': i, 'embedding': i}

print(vocab_lookup)
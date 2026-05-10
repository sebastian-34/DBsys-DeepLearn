const statusEl = document.getElementById("status");
const documentsEl = document.getElementById("documents");

async function loadDocuments() {
	try {
		const response = await fetch("/document");
		if (!response.ok) {
			throw new Error(`Request failed with status ${response.status}`);
		}

		const documents = await response.json();
		renderDocuments(documents);
	} catch (error) {
		statusEl.textContent = `Unable to load documents: ${error.message}`;
		statusEl.style.color = "#b91c1c";
	}
}

function renderDocuments(documents) {
	documentsEl.innerHTML = "";

	if (!Array.isArray(documents) || documents.length === 0) {
		statusEl.textContent = "No documents found.";
		return;
	}

	const fragment = document.createDocumentFragment();

	for (const item of documents) {
		const card = document.createElement("article");
		card.className = "doc-card";

		const id = document.createElement("p");
		id.className = "doc-id";
		id.textContent = item.id;

		const text = document.createElement("p");
		text.className = "doc-text";
		text.textContent = item.documents;

		card.append(id, text);
		fragment.appendChild(card);
	}

	documentsEl.appendChild(fragment);
	statusEl.textContent = `Loaded ${documents.length} documents.`;
}

loadDocuments();

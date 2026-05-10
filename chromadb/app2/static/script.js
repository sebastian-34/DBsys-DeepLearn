const fetchBtn = document.getElementById('fetchBtn');
const statusEl = document.getElementById('status');
const chunksEl = document.getElementById('chunks');
const summaryEl = document.getElementById('summary');
const copyBtn = document.getElementById('copyJsonBtn');

async function fetchChunks(){
	statusEl.textContent = 'Loading...';
	chunksEl.innerHTML = '';
	summaryEl.textContent = '';
	copyBtn.disabled = true;
	try{
		const resp = await fetch('/chunker');
		if(!resp.ok) throw new Error('Server returned ' + resp.status);
		const data = await resp.json();

		// Normalize response into array of {chunk, length}
		let items = [];
		if (Array.isArray(data)){
			if (data.length === 0){
				items = [];
			} else if (typeof data[0] === 'string'){
				// old: array of strings
				items = data.map(s => ({chunk: s, length: s.length}));
			} else if (typeof data[0] === 'object' && data[0] !== null && ('chunk' in data[0] || 'length' in data[0])){
				// array of objects (prefer keys chunk/length)
				items = data.map((o, idx) => ({chunk: o.chunk ?? (o.text ?? ''), length: o.length ?? (o.chunk ? (o.chunk.length) : 0)}));
			} else {
				// fallback: array of unknowns -> stringify
				items = data.map((x, idx) => ({chunk: String(x), length: String(x).length}));
			}
		} else if (typeof data === 'object' && data !== null){
			// mapping: key -> length or key -> chunk
			items = Object.entries(data).map(([k,v]) => {
				if (typeof v === 'number') return {chunk: k, length: v};
				if (typeof v === 'string') return {chunk: v, length: v.length};
				return {chunk: JSON.stringify(v), length: String(JSON.stringify(v)).length};
			});
		} else {
			throw new Error('Unexpected response format');
		}

		// show summary
		const totalChars = items.reduce((s,it)=>s+ (Number(it.length)||0), 0);
		summaryEl.innerHTML = `<strong>Chunks:</strong> ${items.length} &nbsp; <strong>Total characters:</strong> ${totalChars}`;

		// render chunks
		const frag = document.createDocumentFragment();
		items.forEach((c, idx) => {
			const card = document.createElement('div');
			card.className = 'chunk';
			const meta = document.createElement('div');
			meta.className = 'meta';
			meta.textContent = `Chunk ${idx+1} — ${c.length} chars`;
			const pre = document.createElement('div');
			pre.textContent = c.chunk;
			card.appendChild(meta);
			card.appendChild(pre);
			frag.appendChild(card);
		});
		chunksEl.appendChild(frag);

		// prepare JSON mapping
		const lengths = {};
		items.forEach((it, i) => { lengths[`chunk_${i+1}`] = Number(it.length)||0 });
		const json = JSON.stringify(lengths, null, 2);
		copyBtn.disabled = false;
		copyBtn._json = json;
		statusEl.textContent = 'Loaded';
	}catch(e){
		statusEl.textContent = 'Error: ' + e.message;
	}
}

fetchBtn.addEventListener('click', fetchChunks);
copyBtn.addEventListener('click', async () => {
	if(copyBtn._json){
		await navigator.clipboard.writeText(copyBtn._json);
		statusEl.textContent = 'JSON copied to clipboard';
	}
});

// auto-load on page open
window.addEventListener('load', () => {
	// leave as idle; user clicks to fetch
});


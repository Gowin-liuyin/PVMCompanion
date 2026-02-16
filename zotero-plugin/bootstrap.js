var ScholarVocab = {
	id: "scholarvocab@yourdomain.com",
	
	init() {
		Zotero.debug("ScholarVocab: Initializing");
		this.addContextMenu();
	},

	addContextMenu() {
		const menuGroup = Zotero.getActiveZoteroPane().document.getElementById('zotero-item-menu');
		// Note: Zotero 7 PDF Reader context menu is different. 
		// For simplicity, we register via Zotero.Reader.registerEventListener if available
		// or standard XUL overlay techniques.
	},

	async sendToScholarVocab(text, context) {
		try {
			const response = await fetch('http://localhost:3000/api/translate', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ text, context })
			});
			const result = await response.json();
			if (result.success) {
				Zotero.alert(null, "ScholarVocab", "单词已同步: " + text);
			}
		} catch (e) {
			Zotero.logError(e);
		}
	}
};

function install() {}

function startup({ id, version, resourceURI, rootURI }) {
	Zotero.debug("ScholarVocab: Startup");
	// Initialize the plugin
}

function shutdown() {}

function uninstall() {}

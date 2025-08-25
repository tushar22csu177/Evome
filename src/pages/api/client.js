export const API = {
async getKpis() {
// simulate API delay
await new Promise(r=>setTimeout(r, 300));
return { streak: 7, steps: 8420, sleep: 7.2, mood: "Good" };
},
async saveJournal(text) {
await new Promise(r=>setTimeout(r, 200));
return { ok: true };
}
};
// Hanya hash PBKDF2-SHA256 (100.000 iterasi) + salt per user. Tidak ada password plaintext.
export const credentials:Record<string,{salt:string;hash:string}>={
  "sekum@fdi.com":{salt:"fdi-nidhi:sekum:3e1a54fbfac5c0fc",hash:"4b6d6a6c3167b792e052a6fde12bab40314b217ee2e5544e9d217fc4546d548c"},
  "bendum@fdi.com":{salt:"fdi-nidhi:bendum:e4f78e3cf32233e2",hash:"31580d7a757060333ba5cbb92abdeb4623d7fa0687e2389d88d8172717a8f90a"},
  "admin@fdi.com":{salt:"fdi-nidhi:admin:ceaa4aec89cee88b",hash:"3d3cf709c513db9fe9df23148fa8f45f6fd8c1b83bf811d074fb2f597d469dbf"}
};

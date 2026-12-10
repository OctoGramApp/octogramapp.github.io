const dcId = process.argv[2];
let onMessage;

globalThis.self = globalThis;
globalThis.addEventListener = (type, callback) => onMessage = callback;
globalThis.postMessage = (message) => {
	if (message.status === 'pong' || message.status === 'offline') {
		console.log(`DC${dcId}: ${message.status}`);
		process.exit(message.status === 'pong' ? 0 : 1);
	}
};

await import('../../assets/lib/connectivity-worker.js');
onMessage({ data: { intent: 'ping', dcId } });

setTimeout(() => {
	console.log(`DC${dcId}: timeout`);
	process.exit(1);
}, 30000);

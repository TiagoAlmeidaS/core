export function validatePublicKey(key: any, type: string) {
    if (!(key instanceof Uint8Array)) {
        throw new Error('Invalid key: Must be a Uint8Array');
    }
    if (type === 'public' && key.length !== 32) {
        throw new Error(`Invalid public key length: expected 32, got ${key.length}`);
    }
    if (type === 'secret' && key.length !== 64) {
        throw new Error(`Invalid secret key length: expected 64, got ${key.length}`);
    }
}
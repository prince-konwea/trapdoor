
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }
  

  function modInverse(e, phi) {
    let [old_r, r] = [phi, e];
    let [old_s, s] = [1, 0];
  
    while (r !== 0) {
      let q = Math.floor(old_r / r);
      [old_r, r] = [r, old_r - q * r];
      [old_s, s] = [s, old_s - q * s];
    }
  
    if (old_s < 0) old_s += phi;
    return old_s;
  }
  

  function modPow(base, exp, mod) {
    let result = 1;
    base = base % mod;
    while (exp > 0) {
      if (exp % 2 === 1) result = (result * base) % mod;
      exp = Math.floor(exp / 2);
      base = (base * base) % mod;
    }
    return result;
  }
  
  // RSA Key Generation (small primes for demo)
  function generateKeys() {
    const p = 61; // first prime
    const q = 53; // second prime
    const n = p * q;         // modulus
    const phi = (p - 1) * (q - 1); // Euler's totient
  
    let e = 17; // public exponent
    while (gcd(e, phi) !== 1) {
      e++; // ensure e is coprime with phi
    }
  
    const d = modInverse(e, phi); // private key
  
    return {
      publicKey: { e, n },
      privateKey: { d, n },
    };
  }
  

  function encrypt(message, publicKey) {
    const { e, n } = publicKey;
    const code = message.split('').map(c => c.charCodeAt(0));
    return code.map(m => modPow(m, e, n));
  }
  

  function decrypt(cipher, privateKey) {
    const { d, n } = privateKey;
    const decoded = cipher.map(c => modPow(c, d, n));
    return decoded.map(c => String.fromCharCode(c)).join('');
  }
  

  const { publicKey, privateKey } = generateKeys();
  
  const message = "hi";
  const encrypted = encrypt(message, publicKey);
  const decrypted = decrypt(encrypted, privateKey);
  
  console.log("Original:", message);
  console.log("Encrypted:", encrypted);
  console.log("Decrypted:", decrypted);
  
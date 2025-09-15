import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setlength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(true);
  const [password, setpassword] = useState("");
  const [copied, setCopied] = useState(false);

  const passWordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXZYabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) {
      str += "0123456789";
    }
    if (charAllowed) {
      str += "@!#$%^&*()_-+[]}{`~";
    }
    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setpassword(pass);
  }, [length, numberAllowed, charAllowed, setpassword]);

  const copyPasswordToClipBoard = useCallback(() => {
    if (!password) return;
    passWordRef.current?.select();
    window.navigator.clipboard
      .writeText(password)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      })
      .catch(() => {});
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-xl sm:max-w-2xl rounded-2xl shadow-2xl ring-1 ring-white/10 backdrop-blur bg-white/5 p-6 sm:p-8">
          <h1 className="text-center text-2xl sm:text-3xl font-semibold">Password Generator</h1>

          <div className="mt-5 flex items-center gap-3">
            <input
              type="text"
              value={password}
              className="flex-1 font-mono tracking-wider bg-black/20 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500/60 placeholder:text-slate-400"
              placeholder="Your secure password"
              readOnly
              ref={passWordRef}
            />
            <button
              onClick={copyPasswordToClipBoard}
              className={`h-11 px-4 rounded-xl text-sm sm:text-base font-medium transition-colors ${
                copied ? "bg-emerald-500 text-white" : "bg-blue-600 hover:bg-blue-500 text-white"
              }`}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm mb-2">
                Length: <span className="font-semibold">{length}</span>
              </label>
              <input
                type="range"
                min={8}
                max={100}
                value={length}
                onChange={(e) => {
                  setlength(Number(e.target.value));
                }}
                className="w-full accent-blue-600"
              />
            </div>

            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  className="size-5 accent-blue-600"
                  type="checkbox"
                  checked={numberAllowed}
                  onChange={() => {
                    setnumberAllowed((prev) => !prev);
                  }}
                />
                <span>Numbers</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  className="size-5 accent-blue-600"
                  type="checkbox"
                  checked={charAllowed}
                  onChange={() => {
                    setcharAllowed((prev) => !prev);
                  }}
                />
                <span>Characters</span>
              </label>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={passwordGenerator}
              className="h-11 px-4 rounded-xl text-sm sm:text-base font-medium bg-white/10 hover:bg-white/15 ring-1 ring-white/10"
            >
              Regenerate
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

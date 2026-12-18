import {useState} from 'react';
import {Copy, Check, ArrowUpRight, Play} from 'lucide-react';
import {RUST_PROJECT_CODE, TECH_STACK} from '../data/portfolioData';

export function RustCodeExplorer() {
  const [activeFile, setActiveFile] = useState<keyof typeof RUST_PROJECT_CODE>('src/main.rs');
  const [copied, setCopied] = useState(false);
  const [isRunningBench, setIsRunningBench] = useState(false);
  const [benchOutput, setBenchOutput] = useState<string[] | null>(null);
  const [selectedTechCategory, setSelectedTechCategory] = useState<string>('All');

  const files = Object.keys(RUST_PROJECT_CODE) as (keyof typeof RUST_PROJECT_CODE)[];

  const handleCopy = () => {
    navigator.clipboard.writeText(RUST_PROJECT_CODE[activeFile]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunBenchmark = () => {
    setIsRunningBench(true);
    setBenchOutput(['$ cargo tauri build --release']);

    setTimeout(() => {
      setBenchOutput((prev) => [
        ...(prev || []),
        '   Compiling app v0.1.0 (/file-explorer)',
        '   Compiling rusqlite v0.29.0 (bundled SQLite 3.42)',
        '   Finished `release` profile [optimized] in 1.84s',
        '   Launching Tauri IPC subsystem...',
      ]);
    }, 400);

    setTimeout(() => {
      setBenchOutput((prev) => [
        ...(prev || []),
        '⚡ Initializing SQLite engine at %APPDATA%/file_explorer.sqlite3...',
        '   Database tables & composite indexes created (idx_path, idx_name, idx_extension)',
        '   WalkDir indexed C:\\ drive transactions into main_table',
        '   IPC Handlers bound: list_children, search_files, get_file_meta, open_file',
        'ℹ️ Portfolio Web Simulation: In your local desktop shell, this compiles the native desktop binary with real Windows API access.',
        '✅ Tauri Desktop Engine ready: sub-millisecond query responses across indexed paths',
      ]);
      setIsRunningBench(false);
    }, 1200);
  };

  const categories = ['All', ...Array.from(new Set(TECH_STACK.map((t) => t.category)))];
  const filteredTech = selectedTechCategory === 'All' 
    ? TECH_STACK 
    : TECH_STACK.filter((t) => t.category === selectedTechCategory);

  return <section id="engineering">
    <div className="wrap">
      <div className="section-head">
        <div>
          <div className="eyebrow">✦ &nbsp; Systems engineering</div>
          <h2>File explorer <em>in Rust</em></h2>
        </div>
        <a className="resume-link" href="https://github.com/akhmedovfakhriyor/file-explorer">GitHub <ArrowUpRight size={16}/></a>
      </div>
      <div className="split code-work">
        <div>
          <p>I built a file explorer in Rust and Tauri to speed up Windows file search. On my local test set of roughly seven million files, searches took under 0.1 ms.</p>
          <div className="file-list">{files.map(file => <button
            id={'editor-file-' + file.replace(/[/.]/g, '-')} key={file}
            aria-current={activeFile === file} onClick={() => setActiveFile(file)}>{file}</button>)}</div>
          <div className="actions">
            <button className="primary" id="run-cargo-bench-btn" disabled={isRunningBench} onClick={handleRunBenchmark}>
              <Play size={15}/> {isRunningBench ? 'Simulating…' : 'Simulate build'}
            </button>
          </div>
        </div>
        <div className="editor">
          <div><code>{activeFile}</code><button id="copy-code-btn" onClick={handleCopy}>
            {copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? 'Copied' : 'Copy'}
          </button></div>
          <pre tabIndex={0}><code>{RUST_PROJECT_CODE[activeFile]}</code></pre>
          {benchOutput && <div className="simulation">
            <button onClick={() => setBenchOutput(null)} disabled={isRunningBench}>Close simulation ×</button>
            <pre aria-live="polite">{benchOutput.join('\n')}</pre>
          </div>}
        </div>
      </div>
      <div className="section-head toolkit">
        <h3>Tools & skills</h3>
        <div className="filters">{categories.map(cat => <button key={cat}
          aria-pressed={selectedTechCategory === cat} onClick={() => setSelectedTechCategory(cat)}>{cat}</button>)}</div>
      </div>
      <div className="skills">{filteredTech.map(item => <div key={item.name}>
        <b>{item.name}</b><span>{item.level}</span>
      </div>)}</div>
    </div>
  </section>;
}

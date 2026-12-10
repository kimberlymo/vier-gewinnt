import { App } from './App.js';

const rootElement = document.getElementById('root');
if (!rootElement) {
    throw new Error('Could not find #root element');
}

const { createRoot } = ReactDOM as unknown as typeof import('react-dom/client');
createRoot(rootElement).render(<App />);

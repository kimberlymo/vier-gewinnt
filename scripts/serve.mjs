import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceDirectory = fileURLToPath(new URL('../src/', import.meta.url));
const rootPath = resolve(sourceDirectory);
const mimeTypes = {
    '.css': 'text/css; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8'
};

const server = createServer(async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        response.writeHead(405, { Allow: 'GET, HEAD' }).end();
        return;
    }

    let pathname;
    try {
        pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
        response.writeHead(400).end('Bad request');
        return;
    }

    const relativePath = pathname === '/' ? 'connect4.html' : pathname.slice(1);
    const filePath = resolve(rootPath, relativePath);
    if (filePath !== rootPath && !filePath.startsWith(`${rootPath}${sep}`)) {
        response.writeHead(403).end('Forbidden');
        return;
    }

    try {
        const fileInfo = await stat(filePath);
        if (!fileInfo.isFile()) {
            response.writeHead(404).end('Not found');
            return;
        }

        response.writeHead(200, {
            'Content-Length': fileInfo.size,
            'Content-Type': mimeTypes[extname(filePath)] ?? 'application/octet-stream'
        });
        if (request.method === 'HEAD') {
            response.end();
            return;
        }

        createReadStream(filePath).pipe(response);
    } catch (error) {
        if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
            response.writeHead(404).end('Not found');
            return;
        }
        console.error('Failed to serve requested file:', error);
        response.writeHead(500).end('Internal server error');
    }
});

server.listen(4173, '127.0.0.1', () => {
    console.log('Vier gewinnt läuft unter http://127.0.0.1:4173/');
});

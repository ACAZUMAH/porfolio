import { Client, Account } from 'appwrite';


const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT;

const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID;

console.log('Appwrite Endpoint:', endpoint);
console.log('Appwrite Project ID:', projectId);

export const client = new Client()
    .setEndpoint(`${endpoint}`)
    .setProject(`${projectId}`); 

export const account = new Account(client);
export { ID } from 'appwrite';

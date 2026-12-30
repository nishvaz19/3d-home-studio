import react from '@vitejs/plugin-react';export default {plugins:[react()],server:{proxy:{'/api':process.env.API_URL||'http://127.0.0.1:3001'}}}

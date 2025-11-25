# Deploy - IA na Pratica | Summit Women Invest

## Arquivos do Projeto

```
womeninvestaisummit/
├── index.html      # Pagina principal
├── styles.css      # Estilos CSS
├── script.js       # JavaScript
└── DEPLOY.md       # Este arquivo
```

## Deploy Local (Desenvolvimento)

### Opcao 1: Python
```bash
cd /opt/projects/womeninvestaisummit
python3 -m http.server 8080
```
Acesse: http://localhost:8080

### Opcao 2: Node.js (npx serve)
```bash
npx serve /opt/projects/womeninvestaisummit -p 8080
```

## Deploy em Servidor Ubuntu 24.04

### 1. Instalar Nginx
```bash
sudo apt update
sudo apt install nginx -y
```

### 2. Copiar arquivos para o servidor
```bash
# Criar diretorio do site
sudo mkdir -p /var/www/womeninvestaisummit

# Copiar arquivos
sudo cp index.html styles.css script.js /var/www/womeninvestaisummit/

# Ajustar permissoes
sudo chown -R www-data:www-data /var/www/womeninvestaisummit
sudo chmod -R 755 /var/www/womeninvestaisummit
```

### 3. Configurar Nginx
```bash
sudo nano /etc/nginx/sites-available/womeninvestaisummit
```

Conteudo do arquivo:
```nginx
server {
    listen 80;
    server_name seu-dominio.com.br www.seu-dominio.com.br;

    root /var/www/womeninvestaisummit;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    # Cache para assets estaticos
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
}
```

### 4. Ativar o site
```bash
sudo ln -s /etc/nginx/sites-available/womeninvestaisummit /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 5. Configurar HTTPS com Let's Encrypt (Recomendado)
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d seu-dominio.com.br -d www.seu-dominio.com.br
```

## Integracao do Formulario

O formulario esta preparado para integracao. Para conectar a um backend:

### Opcao 1: Google Forms / Typeform
Substitua a acao do formulario pelo link do servico.

### Opcao 2: API Backend
Modifique a funcao `initFormSubmission()` em `script.js`:

```javascript
// Substitua o setTimeout por:
fetch('https://sua-api.com/inscricao', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(data)
})
.then(response => response.json())
.then(result => {
    showSuccessMessage();
})
.catch(error => {
    alert('Erro ao enviar. Tente novamente.');
});
```

### Opcao 3: Formspree / Netlify Forms
Adicione `action` e `method` ao form:
```html
<form action="https://formspree.io/f/SEU_ID" method="POST">
```

## Checklist Pre-Deploy

- [ ] Substituir `seu-dominio.com.br` pelo dominio real
- [ ] Configurar integracao do formulario
- [ ] Testar em dispositivos moveis
- [ ] Validar cores e fontes
- [ ] Configurar SSL/HTTPS
- [ ] Testar formulario de inscricao
- [ ] Adicionar Google Analytics (opcional)
- [ ] Configurar meta tags Open Graph para compartilhamento

## Suporte

Women Invest: https://www.womeninvest.com.br/
NeuronSpark AI: https://neuronspark.ai/

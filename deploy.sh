#!/bin/bash

# Vercel deployment script
echo "🚀 Iniciando deploy para Vercel..."

# Criar arquivo ZIP com o projeto
zip -r cuidar-plus.zip . -x ".git/*" ".gitignore" "node_modules/*"

echo "📦 Ficheiro ZIP criado: cuidar-plus.zip"
echo ""
echo "⚠️  Próximos passos:"
echo "1. Aceda a https://vercel.com/dashboard"
echo "2. Clique em 'Add New...'"
echo "3. Selecione 'Project'"
echo "4. Clique em 'Import Git Repository'"
echo "5. Ou use 'Upload' para fazer upload do ficheiro ZIP"
echo ""
echo "Ficheiro pronto em: $(pwd)/cuidar-plus.zip"

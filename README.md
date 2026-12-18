# TaskFlow — projet personnel DevOps

Petite application de gestion de tâches : frontend statique, API FastAPI et PostgreSQL.

## Lancer avec Docker Compose

1. Copier `.env.example` vers `.env` et modifier le mot de passe local.
2. Démarrer :

   ```bash
   docker compose up --build
   ```

3. Ouvrir http://localhost:8000
4. Documentation API : http://localhost:8000/docs
5. Vérification : http://localhost:8000/api/health

Arrêter : `docker compose down`  
Arrêter et supprimer aussi les données PostgreSQL : `docker compose down -v`

## Lancer les tests localement

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
pytest -q
```

Les tests utilisent une base SQLite locale séparée. L'application conteneurisée utilise PostgreSQL.

## API

- `GET /api/health`
- `GET /api/tasks`
- `POST /api/tasks` avec `{"title":"Ma tâche"}`
- `PATCH /api/tasks/{id}` avec `{"completed":true}`
- `DELETE /api/tasks/{id}`

Projet d'apprentissage : ne pas exposer tel quel en production. Avant un déploiement réel, ajouter notamment migrations de base de données, gestion des secrets, authentification, sauvegardes et contrôles de sécurité.

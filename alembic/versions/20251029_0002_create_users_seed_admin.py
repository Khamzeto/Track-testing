from alembic import op
import sqlalchemy as sa
import bcrypt
from datetime import datetime

revision = '20251029_0002_create_users_seed_admin'
down_revision = '20251029_0001_create_tasks'
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        'users',
        sa.Column('id', sa.Integer, primary_key=True),
        sa.Column('username', sa.String, unique=True, index=True, nullable=False),
        sa.Column('password_hash', sa.String, nullable=False),
        sa.Column('created_at', sa.DateTime, nullable=False),
    )

    # seed admin/admin
    password = 'admin'.encode('utf-8')
    hashed = bcrypt.hashpw(password, bcrypt.gensalt()).decode('utf-8')
    now = datetime.utcnow()
    # Используем connection напрямую для безопасной вставки
    bind = op.get_bind()
    bind.execute(
        sa.text("INSERT INTO users (username, password_hash, created_at) VALUES (:u, :p, :c)"),
        {"u": "admin", "p": hashed, "c": now}
    )


def downgrade() -> None:
    op.drop_table('users')


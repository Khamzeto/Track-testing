from alembic import op
import sqlalchemy as sa

revision = '20251029_0001_create_tasks'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        'tasks',
        sa.Column('id', sa.Integer, primary_key=True),
        sa.Column('title', sa.String, index=True, nullable=False),
        sa.Column('description', sa.String, nullable=True),
        sa.Column('status', sa.Enum('pending', 'in_progress', 'done', name='taskstatus'), nullable=False, server_default='pending'),
        sa.Column('created_at', sa.DateTime, nullable=False),
    )


def downgrade() -> None:
    op.drop_table('tasks')
    op.execute("DROP TYPE IF EXISTS taskstatus")



# AI-GENERATED START
"""Record complaint review history, including existing decisions."""

from alembic import op
import sqlalchemy as sa

revision = "0004_complaint_history"
down_revision = "0003_independent_email_reminders"
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "complaint_events",
        sa.Column("id", sa.Integer, primary_key=True),
        sa.Column(
            "complaint_id",
            sa.Integer,
            sa.ForeignKey("complaints.complaint_id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "admin_id", sa.Integer, sa.ForeignKey("users.user_id"), nullable=False
        ),
        sa.Column("action", sa.String(10), nullable=False),
        sa.Column("comment", sa.String(500)),
        sa.Column("at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index(
        "ix_complaint_events_complaint_id", "complaint_events", ["complaint_id"]
    )
    op.execute("""INSERT INTO complaint_events (complaint_id,admin_id,action,at)
                  SELECT complaint_id,reviewed_by,status,reviewed_at FROM complaints
                  WHERE status <> 'pending'""")


def downgrade():
    op.drop_table("complaint_events")


# AI-GENERATED END

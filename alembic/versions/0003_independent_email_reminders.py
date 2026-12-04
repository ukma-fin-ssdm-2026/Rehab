# AI-GENERATED START
"""Allow daily email reminders without an inbox notification."""

import sqlalchemy as sa

from alembic import op

revision = "0003_independent_email_reminders"
down_revision = "0002_team_foundation"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.alter_column(
        "email_reminder_deliveries",
        "notification_id",
        existing_type=sa.Integer(),
        nullable=True,
    )
    op.create_unique_constraint(
        "uq_email_reminders_recipient_date",
        "email_reminder_deliveries",
        ["recipient_id", "business_date"],
    )


def downgrade() -> None:
    # The old schema cannot represent deliveries without an inbox notification.
    op.execute("DELETE FROM email_reminder_deliveries WHERE notification_id IS NULL")
    op.drop_constraint(
        "uq_email_reminders_recipient_date",
        "email_reminder_deliveries",
        type_="unique",
    )
    op.alter_column(
        "email_reminder_deliveries",
        "notification_id",
        existing_type=sa.Integer(),
        nullable=False,
    )


# AI-GENERATED END

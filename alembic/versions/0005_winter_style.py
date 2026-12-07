# Згенеровано Codex за даними Марії.
"""Allow the winter style in saved profile preferences."""

from alembic import op

revision = "0005_winter_style"
down_revision = "0004_complaint_history"
branch_labels = None
depends_on = None


def upgrade():
    constraint = op.f("ck_users_message_style")
    op.drop_constraint(constraint, "users", type_="check")
    op.create_check_constraint(
        constraint,
        "users",
        "message_style IN ('formal','humorous','zen','strict','winter')",
    )


def downgrade():
    op.execute("UPDATE users SET message_style = 'formal' WHERE message_style = 'winter'")
    constraint = op.f("ck_users_message_style")
    op.drop_constraint(constraint, "users", type_="check")
    op.create_check_constraint(
        constraint,
        "users",
        "message_style IN ('formal','humorous','zen','strict')",
    )

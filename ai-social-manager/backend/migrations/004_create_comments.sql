-- Enums
CREATE TYPE comment_category AS ENUM ('price_query', 'order_query', 'complaint', 'compliment', 'spam', 'other');

CREATE TABLE comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
    platform_comment_id VARCHAR(255) UNIQUE,
    commenter_name VARCHAR(255),
    comment_text TEXT,
    category comment_category DEFAULT 'other',
    reply_text TEXT,
    replied_at TIMESTAMP WITH TIME ZONE,
    is_flagged BOOLEAN DEFAULT FALSE,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_comments_user_id ON comments(user_id);
CREATE INDEX idx_comments_post_id ON comments(post_id);

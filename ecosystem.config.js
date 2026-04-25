// frontend/ecosystem.config.js
module.exports = {
    apps: [
        {
            name:         "trading-frontend",
            script:       "node_modules/.bin/next",
            args:         "start",
            cwd:          __dirname,

            // ── Instances ──────────────────────────────────────────
            instances:    1,
            exec_mode:    "fork",

            // ── Environment ────────────────────────────────────────
            env_production: {
                NODE_ENV: "production",
                PORT:     3000,
            },

            // ── Restart policy ─────────────────────────────────────
            autorestart:          true,
            watch:                false,
            max_memory_restart:   "512M",
            restart_delay:        5000,
            max_restarts:         10,
            min_uptime:           "10s",

            // ── Logging ────────────────────────────────────────────
            log_date_format:      "YYYY-MM-DD HH:mm:ss IST",
            error_file:           "./logs/frontend-error.log",
            out_file:             "./logs/frontend-out.log",
            merge_logs:           true,

            // ── Node.js args ───────────────────────────────────────
            node_args:            "--max-old-space-size=512",
        },
    ],
};
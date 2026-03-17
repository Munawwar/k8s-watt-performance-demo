module.exports = {
  apps: [{
    name: 'preact-app',
    script: 'server/server.ts',
    interpreter: 'node',
    interpreter_args: '--import=tsx',
    exec_mode: 'cluster',
    instances: process.env.WORKERS || 2,
    env: {
      NODE_ENV: 'production',
      ...process.env
    }
  }]
}

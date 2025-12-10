# 1. Inisialisasi npm (optional tapi rapi)
npm init -y

# 2. Jalankan command via Node
node task-cli.js add "Buy groceries"
node task-cli.js add "Finish thesis"
node task-cli.js list

node task-cli.js mark-in-progress 1
node task-cli.js mark-done 2
node task-cli.js list done
node task-cli.js list in-progress

node task-cli.js update 1 "Buy groceries and cook dinner"
node task-cli.js delete 2

https://roadmap.sh/projects/task-tracker
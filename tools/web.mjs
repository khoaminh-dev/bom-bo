import { readdirSync, mkdirSync, copyFileSync } from 'node:fs'
import { dirname } from 'node:path'

function publish(file) {
  const target = 'dist/' + file
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(file, target)
}
for (const file of ['index.html', 'ui/main.js', 'ui/style.css', 'core/ensemble.wav']) publish(file)
for (const file of readdirSync('core')) {
  if (file.endsWith('.js')) publish('core/' + file)
}
for (const file of readdirSync('core/art')) {
  if (file.endsWith('.png') && !['boy.png','home.png','idle.png','wide.png'].includes(file)) publish('core/art/' + file)
}

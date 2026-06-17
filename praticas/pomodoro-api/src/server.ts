import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ ok: true })
})

app.get('/settings', async (req, res) => {
  let settings = await prisma.settings.findFirst()

  if (!settings) {
    settings = await prisma.settings.create({
      data: {
        id: 1,
        workTime: 25,
        shortBreakTime: 5,
        longBreakTime: 15
      }
    })
  }

  res.json(settings)
})

app.put('/settings', async (req, res) => {
  const { workTime, shortBreakTime, longBreakTime } = req.body

  const settings = await prisma.settings.upsert({
    where: { id: 1 },
    update: {
      workTime,
      shortBreakTime,
      longBreakTime
    },
    create: {
      id: 1,
      workTime,
      shortBreakTime,
      longBreakTime
    }
  })

  res.json(settings)
})

app.post('/tasks', async (req, res) => {
  const task = await prisma.task.create({
    data: req.body
  })

  res.status(201).json(task)
})

app.patch('/tasks/:id/complete', async (req, res) => {
  const { id } = req.params
  const { completeDate } = req.body

  const task = await prisma.task.update({
    where: { id },
    data: { completeDate }
  })

  res.json(task)
})

app.patch('/tasks/:id/interrupt', async (req, res) => {
  const { id } = req.params
  const { interruptDate } = req.body

  const task = await prisma.task.update({
    where: { id },
    data: { interruptDate }
  })

  res.json(task)
})

app.get('/tasks', async (req, res) => {
  const tasks = await prisma.task.findMany({
    orderBy: {
      startDate: 'desc'
    }
  })

  res.json(tasks)
})

app.delete('/tasks', async (req, res) => {
  await prisma.task.deleteMany()
  res.status(204).send()
})

app.listen(3333, () => {
  console.log('Servidor rodando na porta 3333')
})
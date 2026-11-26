import { Router } from "express";
import prisma from "../services/prisma";
import { authenticateFirebase } from "../middleware/authenticateFirebase";

const router = Router();

/**
 * Find the PostgreSQL user corresponding to the
 * authenticated Firebase user.
 */
const getDatabaseUser = async (firebaseUid: string) => {
  return prisma.user.findUnique({
    where: {
      firebaseUid,
    },
  });
};

/**
 * CREATE TASK
 * POST /api/tasks
 */
router.post("/", authenticateFirebase, async (req, res) => {
  try {
    const firebaseUid = res.locals.firebaseUser.uid;

    const user = await getDatabaseUser(firebaseUid);

    if (!user) {
      return res.status(404).json({
        message: "User not found. Synchronize the user first.",
      });
    }

    const {
      title,
      description,
      status,
      priority,
      progressPercentage,
      targetDate,
    } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "title is required",
      });
    }

    if (
      progressPercentage !== undefined &&
      (progressPercentage < 0 || progressPercentage > 100)
    ) {
      return res.status(400).json({
        message: "progressPercentage must be between 0 and 100",
      });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        status: status || "NOT_STARTED",
        priority: priority || "MEDIUM",
        progressPercentage: progressPercentage ?? 0,
        targetDate: targetDate ? new Date(targetDate) : null,
        userId: user.id,
      },
    });

    return res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    console.error("Task creation error:", error);

    return res.status(500).json({
      message: "Unable to create task",
    });
  }
});

/**
 * GET ALL TASKS FOR LOGGED-IN USER
 * GET /api/tasks
 */
router.get("/", authenticateFirebase, async (req, res) => {
  try {
    const firebaseUid = res.locals.firebaseUser.uid;

    const user = await getDatabaseUser(firebaseUid);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const tasks = await prisma.task.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      message: "Tasks retrieved successfully",
      tasks,
    });
  } catch (error) {
    console.error("Task retrieval error:", error);

    return res.status(500).json({
      message: "Unable to retrieve tasks",
    });
  }
});

/**
 * GET ONE TASK
 * GET /api/tasks/:id
 */
router.get("/:id", authenticateFirebase, async (req, res) => {
  try {
    const taskId = Number(req.params.id);
    const firebaseUid = res.locals.firebaseUser.uid;

    if (!taskId) {
      return res.status(400).json({
        message: "Valid task ID is required",
      });
    }

    const user = await getDatabaseUser(firebaseUid);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId: user.id,
      },
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    return res.status(200).json({
      message: "Task retrieved successfully",
      task,
    });
  } catch (error) {
    console.error("Task retrieval error:", error);

    return res.status(500).json({
      message: "Unable to retrieve task",
    });
  }
});

/**
 * UPDATE TASK
 * PUT /api/tasks/:id
 */
router.put("/:id", authenticateFirebase, async (req, res) => {
  try {
    const taskId = Number(req.params.id);
    const firebaseUid = res.locals.firebaseUser.uid;

    if (!taskId) {
      return res.status(400).json({
        message: "Valid task ID is required",
      });
    }

    const user = await getDatabaseUser(firebaseUid);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const existingTask = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId: user.id,
      },
    });

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    const {
      title,
      description,
      status,
      priority,
      progressPercentage,
      targetDate,
    } = req.body;

    if (
      progressPercentage !== undefined &&
      (progressPercentage < 0 || progressPercentage > 100)
    ) {
      return res.status(400).json({
        message: "progressPercentage must be between 0 and 100",
      });
    }

    const updatedTask = await prisma.task.update({
      where: {
        id: taskId,
      },
      data: {
        title,
        description,
        status,
        priority,
        progressPercentage,
        targetDate:
          targetDate !== undefined
            ? targetDate
              ? new Date(targetDate)
              : null
            : undefined,
      },
    });

    return res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask,
    });
  } catch (error) {
    console.error("Task update error:", error);

    return res.status(500).json({
      message: "Unable to update task",
    });
  }
});

/**
 * DELETE TASK
 * DELETE /api/tasks/:id
 */
router.delete("/:id", authenticateFirebase, async (req, res) => {
  try {
    const taskId = Number(req.params.id);
    const firebaseUid = res.locals.firebaseUser.uid;

    if (!taskId) {
      return res.status(400).json({
        message: "Valid task ID is required",
      });
    }

    const user = await getDatabaseUser(firebaseUid);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const existingTask = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId: user.id,
      },
    });

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    await prisma.task.delete({
      where: {
        id: taskId,
      },
    });

    return res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error("Task deletion error:", error);

    return res.status(500).json({
      message: "Unable to delete task",
    });
  }
});

export default router;
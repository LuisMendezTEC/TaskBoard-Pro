
import { HTML_TAGS } from "../../../shared/constants/html-tags.constants"
import { TASK_UI_TEXT } from "../constants/TaskUi.constans"

const LiTag = HTML_TAGS.LI
const ButtonTag = HTML_TAGS.BUTTON
const SpanTag = HTML_TAGS.SPAN


export function TaskItem({ task, onToggleTask, onDeleteTask }) {
  return (
    <LiTag>
      <SpanTag>
        {task.title} - {task.completed ? "Completada" : "Pendiente"}
      </SpanTag>

      <ButtonTag onClick={() => onToggleTask(task.id)}>
        {TASK_UI_TEXT.TOGGLE_BUTTON}
      </ButtonTag>

      <ButtonTag onClick={() => onDeleteTask(task.id)}>
        {TASK_UI_TEXT.DELETE_BUTTON}
      </ButtonTag>
    </LiTag>
  )
}
import { TASK_UI_TEXT } from "../constants/TaskUi.constans"
import { HTML_TAGS } from "../../../shared/constants/html-tags.constants"
import { TaskItem } from "./TaskItem"

const SectionTag = HTML_TAGS.SECTION
const TitleTag = HTML_TAGS.H3
const PTag = HTML_TAGS.P
const UlTag = HTML_TAGS.UL
const LiTag = HTML_TAGS.LI



export function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  return (
    <SectionTag>
      <TitleTag>{TASK_UI_TEXT.LIST_TITLE}</TitleTag>

      {tasks.length === 0 ? (
        <PTag>{TASK_UI_TEXT.EMPTY_MESSAGE}</PTag>
      ) : (
        <UlTag>
          {tasks.map((task) => (
            <LiTag key={task.id}>
              <TaskItem
                task={task}
                onToggleTask={onToggleTask}
                onDeleteTask={onDeleteTask}
              
              />
              </LiTag>
          ))}
        </UlTag>
      )}
    </SectionTag>
  )
}
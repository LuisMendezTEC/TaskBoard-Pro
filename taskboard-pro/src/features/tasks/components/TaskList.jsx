import { TASK_UI_TEXT } from "./constants/task-ui.constans"
import { HTML_TAGS } from "../../../shared/constants/html-tags.constants"

const SectionTag = HTML_TAGS.SECTION
const TitleTag = HTML_TAGS.H3
const PTag = HTML_TAGS.P
const UlTag = HTML_TAGS.UL
const LiTag = HTML_TAGS.LI



export function TaskList({ tasks }) {
  return (
    <SectionTag>
      <TitleTag>{TASK_UI_TEXT.LIST_TITLE}</TitleTag>

      {tasks.length === 0 ? (
        <PTag>{TASK_UI_TEXT.EMPTY_MESSAGE}</PTag>
      ) : (
        <UlTag>
          {tasks.map((task) => (
            <LiTag key={task.id}>{task.title}</LiTag>
          ))}
        </UlTag>
      )}
    </SectionTag>
  )
}
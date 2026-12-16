import FieldAction from "@/components/examples/field/action"
import FieldDefault from "@/components/examples/field/default"
import FieldError from "@/components/examples/field/error"
import FieldHint from "@/components/examples/field/hint"
import FieldMultiline from "@/components/examples/field/multiline"

export default function FieldBoard() {
  return <>
    <div className="sys-board-row"><code>label</code><div><FieldDefault /></div></div>
    <div className="sys-board-row"><code>hint</code><div><FieldHint /></div></div>
    <div className="sys-board-row"><code>error</code><div><FieldError /></div></div>
    <div className="sys-board-row"><code>action</code><div><FieldAction /></div></div>
    <div className="sys-board-row"><code>multiline</code><div><FieldMultiline /></div></div>
  </>
}

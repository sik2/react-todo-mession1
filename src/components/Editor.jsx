import { useState } from "react";
import "./Editor.css";

const Editor = ({ onCreate }) => {
  const [content, setContent] = useState("");

  const onChangeContent = (e) => {
    setContent(e.target.value);
  };

  const onSubmit = () => {
    const trimmedContent = content.trim();

    if (!trimmedContent) {
      return;
    }

    onCreate(trimmedContent);
    setContent("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  };

  return (
    <div className="Editor">
      <input
        value={content}
        onChange={onChangeContent}
        onKeyDown={onKeyDown}
        placeholder="새로운 todo"
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  );
};

export default Editor;

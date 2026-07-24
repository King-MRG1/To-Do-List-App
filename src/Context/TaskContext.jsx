import { createContext } from "react";
export let TaskContext = createContext([
  {
    id: "1",
    title: "تعلم رياكت",
    description: "الانتهاء قريبا",
    isDone: false,
  },
  {
    id: "2",
    title: "قراءة كتاب",
    description: "20 صفحة اليوم",
    isDone: false,
  },
  {
    id: "3",
    title: "مشاهدة بودكاست",
    description: "تعلم كيف تتعلم",
    isDone: false,
  },
]);

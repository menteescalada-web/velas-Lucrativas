
export interface Resource {
  title: string;
  content: string;
  type: 'PDF' | 'LINK' | 'DOC';
}

export interface Lesson {
  id: string;
  title: string;
  youtubeId: string;
  duration: string;
  description: string;
  thumbnail: string;
  isCompleted: boolean;
  resource?: Resource;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface CourseState {
  currentLessonId: string;
  completedLessonIds: string[];
}

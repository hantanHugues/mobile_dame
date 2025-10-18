import LessonCard from '../LessonCard';

export default function LessonCardExample() {
  return (
    <div className="p-4">
      <LessonCard
        title="Les ouvertures fondamentales aux dames"
        instructor="Pierre Beaumont"
        duration="12 min"
        level="Débutant"
        progress={45}
        onClick={() => console.log('Starting lesson')}
      />
    </div>
  );
}

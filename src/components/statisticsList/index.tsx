import { StatisticsItem } from "../statisticsItem";
import { useAppSelector } from "../../app/hooks";

export const StatisticsList = () => {
  const statistics = useAppSelector((state) => state.statistics.statistics);

  const today = new Date().toISOString().split("T")[0];
  const sessionsToday = statistics.filter(
    (record) => record.date === today,
  ).length;

  const totalSessions = statistics.length;

  const tasks = useAppSelector((state) => state.tasks.tasks);
  const activeTask = tasks.filter((task) => !task.status).length;
  const completedTask = tasks.filter((task) => task.status).length;
  return (
    <div>
      <ul className="mt-6 list-none flex justify-around items-center gap-4">
        <StatisticsItem textInfo={"Сегодня"}>
          {sessionsToday}
        </StatisticsItem>
        <StatisticsItem textInfo={"Всего сессий"}>
          {totalSessions}
        </StatisticsItem>
        <StatisticsItem textInfo={"Выполненно"}>
          {completedTask}
        </StatisticsItem>
        <StatisticsItem textInfo={"Активных"}>
          {activeTask}
        </StatisticsItem>
      </ul>
    </div>
  );
};

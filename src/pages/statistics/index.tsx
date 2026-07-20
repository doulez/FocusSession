import { useAppSelector } from '../../app/hooks'
import { StatisticsList } from '../../components/statisticsList';

export const Statistics = () => {
  const statistics = useAppSelector(state => state.statistics.statistics);
  return (
    <>
        <div className='mt-10'>
          <h2 className='text-base leading-6 font-light text-[#0A0A0A]'>Статистика</h2>
          <StatisticsList/>
        </div>

        <div className='mt-6'>
          <h2 className='text-base leading-6 font-light text-[#0A0A0A]'>История</h2>          
          {statistics.length === 0 
          ? <p className="pt-12 pb-16 text-center text-base leading-6 text-[#6A7282]">
              Нет завершенных сессий
            </p>
          : <ul className='mt-3 pb-8 space-y-2'>
            {statistics.map(statistic => (
              <li className='flex justify-between items-center w-full h-17.5 p-3 bg-white border border-black/10 rounded-xl'>
              <div>
                <p className='text-base leading-6 text-[#0A0A0A]'>{statistic.taskTitle}</p>
                <span className='text-sm leading-5 text-[#6A7282]'>{statistic.startTime} мин</span>
              </div>
              <p className='text-sm leading-5 text-[#4A5565]'>{Math.floor(statistic.duration / 60)} мин</p>
            </li>
            ))}
          </ul>
        }
        </div>
        </>
  )
}
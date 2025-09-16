import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../../redux/store';
import { addPerformance, updatePerformance } from '../store/performanceSlice';
import { Performance } from '../models/Performance';

export const usePerformances = () => {
  const items = useSelector((state: RootState) => state.performance.items);
  const config = useSelector((state: RootState) => state.performance.config);
  const dispatch = useDispatch<AppDispatch>();

  const add = (p: Performance) => dispatch(addPerformance(p));
  const update = (p: Performance) => dispatch(updatePerformance(p));

  return { items, config, add, update };
};

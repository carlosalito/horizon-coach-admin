export type HorizonSportSelectorProps = {
  title: string;
  description: string;
  icon: string;
  value: string;
  selected: boolean;
};

export function useHorizonSportSelector(props: HorizonSportSelectorProps, emit: (event: 'update:selected', value: boolean) => void) {
  function onToggle() {
    emit('update:selected', !props.selected);
  }

  return { onToggle };
}

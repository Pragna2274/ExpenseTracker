interface Props {
  title: string;
}

export function ChartPlaceholder({ title }: Props) {
  return (
    <div className="h-52 rounded-lg border bg-background p-4 flex items-center justify-center">
      <span className="text-sm text-muted-foreground">
        {title} (chart coming soon)
      </span>
    </div>
  );
}
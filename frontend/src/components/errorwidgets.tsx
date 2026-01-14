interface IErrorWidgetArgs {
  error: string;
}

export default function ErrorWidget({ error }: IErrorWidgetArgs) {
  return (
    <p className="border border-red-500 rounded-md p-2 text-red-500 bg-red-500/15">
      {error}
    </p>
  );
}

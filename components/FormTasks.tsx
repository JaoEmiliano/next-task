"use client";

import { useForm } from "react-hook-form";

export type FormTasksType = {
  id?: number;
  title: string;
  description: string;
};

function FormTasks({
  onSubmit,
  defaultValues,
}: {
  onSubmit: (data: FormTasksType) => Promise<void>;
  defaultValues?: FormTasksType;
}) {
  const { register, handleSubmit } = useForm({
    defaultValues,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col max-w-xl"
    >
      <input
        {...register("title")}
        placeholder="Título da tarefa"
        required
        className="border border-black p-3 arounded w-full max-w-xl text-base"
      />

      <textarea
        {...register("description")}
        placeholder="Descrição"
        required
        className="border border-black p-3 arounded mt-4 w-full max-w-xl text-base"
      />

      <input type="hidden" {...register("id")} />

      <button
        type="submit"
        className= " bg-black text-white p-3 rounded mt-4 w-32 hover:bg-white hover:text-black transition-colors duration-200">
        Adicionar
      </button>
    </form>
  );
}

export default FormTasks;
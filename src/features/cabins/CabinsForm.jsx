import { useForm } from "react-hook-form";
import useAddCabin from "../../hooks/useAddCabin";
import Button from "../../ui/Button";

function CabinsForm({ onClose }) {
  const { mutate, isPending } = useAddCabin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    mutate(data, {
      onSuccess: () => {
        onClose(false);
      },
    });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full  flex-col justify-center gap-4 items-center"
    >
      <div
        className="flex
       justify-around w-full items-center"
      >
        <label className="w-40 shrink-0" htmlFor="cabinName">
          Cabin name
        </label>
        <div className="flex flex-col justify-center items-center w-full">
          <input
            id="cabinName"
            type="text"
            className="border flex-1 border-stone-200 px-4 py-1 rounded-2xl"
            {...register("name", { required: true })}
          />
          {errors.name && (
            <p className="text-sm text-red-500">this field is required</p>
          )}
        </div>
      </div>

      {/*  */}

      <div
        className="flex
       justify-around w-full items-center"
      >
        <label className="w-40 shrink-0" htmlFor="maximumCapasity">
          Maximum Capasity
        </label>
        <div className="flex flex-col justify-center items-center w-full">
          <input
            id="maximumCapasity"
            type="number"
            className="border flex-1 border-stone-200 px-4 py-1 rounded-2xl"
            {...register("maxCapasity", {
              required: true,
              valueAsNumber: true,
            })}
          />
          {errors.maxCapasity && (
            <p className="text-sm text-red-500">this field is required</p>
          )}
        </div>
      </div>

      {/*  */}

      <div
        className="flex
       justify-around w-full items-center"
      >
        <label className="w-40 shrink-0" htmlFor="regularPrice">
          Regular Price
        </label>
        <div className="flex justify-center items-center w-full flex-col ">
          <input
            id="regularPrice"
            type="number"
            className="border flex-1 border-stone-200 px-4 py-1 rounded-2xl"
            {...register("regularPrice", {
              required: true,
              valueAsNumber: true,
            })}
          />
          {errors.regularPrice && (
            <p className="text-sm text-red-500">this field is required</p>
          )}
        </div>
      </div>

      {/*  */}

      <div
        className="flex
       justify-around w-full items-center"
      >
        <label className="w-40 shrink-0" htmlFor="discount">
          Discount
        </label>
        <div className="flex flex-col justify-center items-center w-full">
          <input
            id="discount"
            type="number"
            className="border flex-1 border-stone-200 px-4 py-1 rounded-2xl"
            {...register("discount", { required: true, valueAsNumber: true })}
          />
          {errors.discount && (
            <p className="text-sm text-red-500">this field is required</p>
          )}
        </div>
      </div>

      {/*  */}

      <div
        className="flex
       justify-around w-full items-center"
      >
        <label className="w-40 shrink-0" htmlFor="description">
          Description for website
        </label>
        <textarea
          name="description"
          id="description"
          className="border flex-1 border-stone-200 px-4 py-1 rounded-2xl"
          {...register("description")}
        ></textarea>
      </div>

      {/*  */}
      <div
        className="flex
       justify-around w-full items-center"
      >
        <label className="w-40 shrink-0" htmlFor="image">
          Cabin Photo
        </label>
        <input
          id="cabinPhoto"
          type="text"
          className="border flex-1 border-stone-200 px-4 py-1 rounded-2xl"
        />
      </div>
      <div className="flex justify-between w-full gap-4">
        <Button type="submit" disabled={isPending}>
          Send
        </Button>
        <Button type="reset" varient="danger">
          Reset
        </Button>
      </div>
    </form>
  );
}
export default CabinsForm;

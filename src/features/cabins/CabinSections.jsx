import useCabins from "../../hooks/useGetCabins";
import useDeleteCabin from "../../hooks/useDeletCabin";
import Loader from "../../ui/Loader";
import ErrorMessage from "../../ui/ErrorMessage";
import Button from "../../ui/Button";

function CabinTable() {
  const { data: cabins, isLoading, isError, error } = useCabins();
  const { mutate, isPending } = useDeleteCabin();

  if (isLoading) return <Loader />;

  if (isError) return <ErrorMessage>{error.message}</ErrorMessage>;

  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full border-collapse">
        {/* Header */}
        <thead className="bg-gray-50">
          <tr className="border-b border-gray-200">
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Cabin
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Capacity
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Price
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Discount
            </th>

            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">
              Actions
            </th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {cabins?.map((cabin) => (
            <tr
              key={cabin.id}
              className="border-b border-gray-100 transition-colors hover:bg-gray-50"
            >
              {/* Cabin */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-4">
                  <img
                    src={cabin.image}
                    alt={cabin.name}
                    className="h-16 w-20 rounded-lg object-cover"
                  />

                  <div>
                    <p className="font-semibold text-gray-800">{cabin.name}</p>

                    <p className="mt-1 text-sm text-gray-400">
                      Cabin #{cabin.id}
                    </p>
                  </div>
                </div>
              </td>

              {/* Capacity */}
              <td className="px-6 py-4">
                <span className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700">
                  {cabin.maxCapasity} Guests
                </span>
              </td>

              {/* Price */}
              <td className="px-6 py-4">
                <span className="font-semibold text-gray-800">
                  ${cabin.regularPrice}
                </span>
              </td>

              {/* Discount */}
              <td className="px-6 py-4">
                {cabin.discount > 0 ? (
                  <span className="rounded-md bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
                    {cabin.discount}%
                  </span>
                ) : (
                  <span className="text-sm text-gray-400">No discount</span>
                )}
              </td>

              {/* Actions */}
              <td className="px-6 py-4">
                <div className="flex justify-end gap-2">
                  <Button varient="secondary">Edit</Button>
                  <Button
                    varient="danger"
                    onClick={() => mutate(cabin.id)}
                    disabled={isPending}
                  >
                    delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CabinTable;

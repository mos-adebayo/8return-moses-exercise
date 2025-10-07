const fetchWithRetry = async (
  path: string,
  options: RequestInit,
  contentType: string,
) => {
  const res = await fetch(`${import.meta.env.VITE_API_ENDPOINT}/${path}`, {
    ...options,
    headers: {
      ...(contentType && { "Content-Type": contentType }),
    },
  });

  return res;
};

export const postAPI = async (path: string, payload: unknown) => {
  return fetchWithRetry(
    path,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    "application/json",
  );
};

export const putAPI = async (path: string, payload: unknown) => {
  return fetchWithRetry(
    path,
    {
      method: "PUT",
      body: JSON.stringify(payload),
    },
    "application/json",
  );
};

export const getAPI = async (path: string) => {
  return fetchWithRetry(
    path,
    {
      method: "GET",
    },
    "application/json",
  );
};

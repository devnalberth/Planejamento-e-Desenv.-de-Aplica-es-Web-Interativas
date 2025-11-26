const swap = (vetor, posA, posB) => {
  const temp = vetor[posA];
  vetor[posA] = vetor[posB];
  vetor[posB] = temp;
};

const shuffle = (vetor, trocas) => {
  for (let i = 0; i < trocas; i += 1) {
    const posA = Math.floor(Math.random() * vetor.length);
    const posB = Math.floor(Math.random() * vetor.length);
    swap(vetor, posA, posB);
  }
};

const bubble_sort = (vetor) => {
  const arr = [...vetor];
  for (let i = 0; i < arr.length - 1; i += 1) {
    for (let j = 0; j < arr.length - 1 - i; j += 1) {
      if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
      }
    }
  }
  return arr;
};

const selection_sort = (vetor) => {
  const arr = [...vetor];
  for (let i = 0; i < arr.length - 1; i += 1) {
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j += 1) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      swap(arr, i, minIndex);
    }
  }
  return arr;
};

const particionamento = (vetor, inicio, fim, pivot) => {
  let i = inicio;
  let j = fim;
  while (i <= j) {
    while (vetor[i] < pivot) i += 1;
    while (vetor[j] > pivot) j -= 1;
    if (i <= j) {
      swap(vetor, i, j);
      i += 1;
      j -= 1;
    }
  }
  return i;
};

const quick_sort = (vetor, inicio = 0, fim = vetor.length - 1) => {
  const arr = vetor;
  if (arr.length === 0) return arr;
  const index = particionamento(arr, inicio, fim, arr[Math.floor((inicio + fim) / 2)]);
  if (inicio < index - 1) quick_sort(arr, inicio, index - 1);
  if (index < fim) quick_sort(arr, index, fim);
  return arr;
};

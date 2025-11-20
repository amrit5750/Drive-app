import {
  BlobSASPermissions,
  SASProtocol,
  StorageSharedKeyCredential,
  generateBlobSASQueryParameters,
  BlobServiceClient,
} from "@azure/storage-blob";

const account = process.env.AZURE_STORAGE_ACCOUNT!;
const key = process.env.AZURE_STORAGE_KEY!;
export const containerName = process.env.AZURE_BLOB_CONTAINER!;
const creds = new StorageSharedKeyCredential(account, key);
export const blobService = new BlobServiceClient(
  `https://${account}.blob.core.windows.net`,
  creds
);
export const containerClient = blobService.getContainerClient(containerName);

export function makeWriteSAS(
  blobName: string,
  contentType: string,
  minutes = 10
) {
  const startsOn = new Date(Date.now() - 60_000);
  const expiresOn = new Date(Date.now() + minutes * 60_000);
  const perms = BlobSASPermissions.parse("cw"); // create+write
  return generateBlobSASQueryParameters(
    {
      protocol: SASProtocol.Https,
      containerName,
      blobName,
      permissions: perms,
      startsOn,
      expiresOn,
      contentType,
      cacheControl: "private",
    },
    creds
  ).toString();
}

export function makeReadSAS(blobName: string, filename?: string, minutes = 5) {
  const startsOn = new Date(Date.now() - 60_000);
  const expiresOn = new Date(Date.now() + minutes * 60_000);
  const perms = BlobSASPermissions.parse("r");
  return generateBlobSASQueryParameters(
    {
      protocol: SASProtocol.Https,
      containerName,
      blobName,
      permissions: perms,
      startsOn,
      expiresOn,
      contentDisposition: filename
        ? `attachment; filename="${filename.replace(/"/g, "")}"`
        : undefined,
      cacheControl: "private",
    },
    creds
  ).toString();
}

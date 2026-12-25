// Metro turns an imported sound or font into an asset number.
declare module "*.wav" {
  const asset: number;
  export default asset;
}
declare module "*.ttf" {
  const asset: number;
  export default asset;
}

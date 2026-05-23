import axiosInstance from "./axiosInstance";

export const searchService = {
  /**
   * Search routes by from/to stop names
   * @param {string} from - name of the starting stop
   * @param {string} to   - name of the destination stop
   */
  searchRoute: (from, to) =>
    axiosInstance.get("/search/route-with-fare", { params: { from, to } }),
};

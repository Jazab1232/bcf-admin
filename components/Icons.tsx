const WarningIcon = ({ width = 48, height = 48, fill = "#E06D5E" }) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M20.58 7.71992L3.64004 35.9999C3.29078 36.6048 3.10598 37.2905 3.10402 37.989C3.10206 38.6874 3.28302 39.3742 3.62889 39.981C3.97477 40.5878 4.47349 41.0934 5.07546 41.4476C5.67742 41.8018 6.36164 41.9922 7.06004 41.9999H40.94C41.6384 41.9922 42.3227 41.8018 42.9246 41.4476C43.5266 41.0934 44.0253 40.5878 44.3712 39.981C44.7171 39.3742 44.898 38.6874 44.8961 37.989C44.8941 37.2905 44.7093 36.6048 44.36 35.9999L27.42 7.71992C27.0635 7.13213 26.5615 6.64616 25.9624 6.30889C25.3634 5.97162 24.6875 5.79443 24 5.79443C23.3126 5.79443 22.6367 5.97162 22.0377 6.30889C21.4386 6.64616 20.9366 7.13213 20.58 7.71992Z"
            fill={fill}
            stroke="#F2F2F2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M24 18V26"
            stroke="#F2F2F2"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M24 34H24.02"
            stroke="#F2F2F2"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default WarningIcon;

export const Listings = () => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.25 5.75L8 0.5L14.75 5.75V14C14.75 14.3978 14.592 14.7794 14.3107 15.0607C14.0294 15.342 13.6478 15.5 13.25 15.5H2.75C2.35218 15.5 1.97064 15.342 1.68934 15.0607C1.40804 14.7794 1.25 14.3978 1.25 14V5.75Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
    </svg>

);

export const SubAccounts = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 15.75V14.25C12 13.4544 11.6839 12.6913 11.1213 12.1287C10.5587 11.5661 9.79565 11.25 9 11.25H3.75C2.95435 11.25 2.19129 11.5661 1.62868 12.1287C1.06607 12.6913 0.75 13.4544 0.75 14.25V15.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6.375 8.25C8.03185 8.25 9.375 6.90685 9.375 5.25C9.375 3.59315 8.03185 2.25 6.375 2.25C4.71815 2.25 3.375 3.59315 3.375 5.25C3.375 6.90685 4.71815 8.25 6.375 8.25Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 5.25C15.1786 5.25 15.3433 5.3454 15.4326 5.5L17.3818 8.875C17.4711 9.02964 17.4711 9.22036 17.3818 9.375C17.2925 9.5297 17.1269 9.625 16.9482 9.625H13.0518C12.8731 9.625 12.7075 9.5297 12.6182 9.375C12.5289 9.22036 12.5289 9.02964 12.6182 8.875L14.5674 5.5L14.6035 5.44531C14.6974 5.32314 14.8435 5.25 15 5.25Z" stroke="currentColor" strokeLinejoin="round" />
    </svg>

);

export const Vendors = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 15.75V14.25C12 13.4544 11.6839 12.6913 11.1213 12.1287C10.5587 11.5661 9.79565 11.25 9 11.25H3.75C2.95435 11.25 2.19129 11.5661 1.62868 12.1287C1.06607 12.6913 0.75 13.4544 0.75 14.25V15.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6.375 8.25C8.03185 8.25 9.375 6.90685 9.375 5.25C9.375 3.59315 8.03185 2.25 6.375 2.25C4.71815 2.25 3.375 3.59315 3.375 5.25C3.375 6.90685 4.71815 8.25 6.375 8.25Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 6V10.5" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" />
        <path d="M17.25 8.25H12.75" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" />
        <path d="M13.4092 6.65894L16.5912 9.84092" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" />
        <path d="M16.5912 6.65908L13.4092 9.84106" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" />
        <path d="M15 9.5C15.8284 9.5 16.5 8.82843 16.5 8C16.5 7.17157 15.8284 6.5 15 6.5C14.1716 6.5 13.5 7.17157 13.5 8C13.5 8.82843 14.1716 9.5 15 9.5Z" fill="#F2F2F2" />
    </svg>


);

export const Admin = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 15.75V14.25C12 13.4544 11.6839 12.6913 11.1213 12.1287C10.5587 11.5661 9.79565 11.25 9 11.25H3.75C2.95435 11.25 2.19129 11.5661 1.62868 12.1287C1.06607 12.6913 0.75 13.4544 0.75 14.25V15.75" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6.375 8.25C8.03185 8.25 9.375 6.90685 9.375 5.25C9.375 3.59315 8.03185 2.25 6.375 2.25C4.71815 2.25 3.375 3.59315 3.375 5.25C3.375 6.90685 4.71815 8.25 6.375 8.25Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 6V10.5" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" />
        <path d="M17.25 8.25H12.75" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" />
        <path d="M13.4092 6.65894L16.5912 9.84092" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" />
        <path d="M16.5912 6.65908L13.4092 9.84106" stroke="currentColor" strokeLinecap="square" strokeLinejoin="round" />
        <path d="M15 9.5C15.8284 9.5 16.5 8.82843 16.5 8C16.5 7.17157 15.8284 6.5 15 6.5C14.1716 6.5 13.5 7.17157 13.5 8C13.5 8.82843 14.1716 9.5 15 9.5Z" fill="#F2F2F2" />
    </svg>


);
export const ArrowUp = () => (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 7.42969L7 0.429688L0 7.42969L14 7.42969Z" fill="#4290E9" />
    </svg>
);
export const ArrowDown = () => (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0.429687L7 7.42969L14 0.429688L0 0.429687Z" fill="#4290E9" />
    </svg>
);
export const DropDownArrow = () => (
    <svg width="14" height="9" viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1.42969L7 7.42969L13 1.42969" stroke="#4290E9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
export const BackArrow = () => (
    <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 13L1 7L7 1" stroke="#F2F2F2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
export const Eye = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_463_7138)">
            <path d="M17.94 17.94C16.2306 19.243 14.1491 19.9649 12 20C5 20 1 12 1 12C2.24389 9.68192 3.96914 7.65663 6.06 6.06003M9.9 4.24002C10.5883 4.0789 11.2931 3.99836 12 4.00003C19 4.00003 23 12 23 12C22.393 13.1356 21.6691 14.2048 20.84 15.19M14.12 14.12C13.8454 14.4148 13.5141 14.6512 13.1462 14.8151C12.7782 14.9791 12.3809 15.0673 11.9781 15.0744C11.5753 15.0815 11.1752 15.0074 10.8016 14.8565C10.4281 14.7056 10.0887 14.4811 9.80385 14.1962C9.51897 13.9113 9.29439 13.572 9.14351 13.1984C8.99262 12.8249 8.91853 12.4247 8.92563 12.0219C8.93274 11.6191 9.02091 11.2219 9.18488 10.8539C9.34884 10.4859 9.58525 10.1547 9.88 9.88003" stroke="#666666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M1 1L23 23" stroke="#666666" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
            <clipPath id="clip0_463_7138">
                <rect width="24" height="24" fill="white" />
            </clipPath>
        </defs>
    </svg>

);
export const PreviewImage = ({ className = '' }) => (
    <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M19 3.5H5C3.89543 3.5 3 4.39543 3 5.5V19.5C3 20.6046 3.89543 21.5 5 21.5H19C20.1046 21.5 21 20.6046 21 19.5V5.5C21 4.39543 20.1046 3.5 19 3.5Z" stroke="#4290E9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 10.5C9.32843 10.5 10 9.82843 10 9C10 8.17157 9.32843 7.5 8.5 7.5C7.67157 7.5 7 8.17157 7 9C7 9.82843 7.67157 10.5 8.5 10.5Z" stroke="#4290E9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 15.5L16 10.5L5 21.5" stroke="#4290E9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>

);
export const ArrowUpOrange = () => (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 7.59375L7 0.59375L0 7.59375L14 7.59375Z" fill="#DC9600" />
    </svg>
)
export const ArrowDownOrange = () => (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0.593749L7 7.59375L14 0.59375L0 0.593749Z" fill="#DC9600" />
    </svg>
)
export const ChevronDownIcon = () => (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 7.09375L7 1.09375L1 7.09375" stroke="#4290E9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>

)
export const EditIcon3 = () => (
    <svg width="56" height="42" viewBox="0 0 56 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.458824" y="0.458824" width="55.0824" height="41.0824" rx="5.54118" fill="#EEEEEE" />
        <rect x="0.458824" y="0.458824" width="55.0824" height="41.0824" rx="5.54118" stroke="#BBBBBB" strokeWidth="0.917647" />
        <g clipPath="url(#clip0_43_40609)">
            <path d="M19 26.2496V29.9996H22.75L33.81 18.9396L30.06 15.1896L19 26.2496ZM36.71 16.0396C37.1 15.6496 37.1 15.0196 36.71 14.6296L34.37 12.2896C33.98 11.8996 33.35 11.8996 32.96 12.2896L31.13 14.1196L34.88 17.8696L36.71 16.0396Z" fill="#7D7D7D" />
        </g>
        <defs>
            <clipPath id="clip0_43_40609">
                <rect width="24" height="24" fill="white" transform="translate(16 9)" />
            </clipPath>
        </defs>
    </svg>
);

export const DownloadIcon = ({ width, height, fill }: { width: string; height: string; fill: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        fill={fill}
        width={width}
        height={height}
        viewBox="0 0 24 24"
    >
        <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
    </svg>
);

export const AddImage = () => (
  <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M76 12H20C15.5817 12 12 15.5817 12 20V76C12 80.4183 15.5817 84 20 84H76C80.4183 84 84 80.4183 84 76V20C84 15.5817 80.4183 12 76 12Z" stroke="#8E8E8E" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M48 32V64" stroke="#8E8E8E" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M32 48H64" stroke="#8E8E8E" strokeLinecap="round" strokeLinejoin="round" />
  </svg>

)
import styled from "styled-components"

export const BaseInfoWrapper = styled.div`
    padding: 7px 0;

    .base-info {
        display: flex;
        
        strong { 
            flex-shrink: 0; 
        }

        span {
            margin-left: 30px;

            a {
                color: #1ab5e0;
                text-decoration: none;
            }
        }
    }
    
`

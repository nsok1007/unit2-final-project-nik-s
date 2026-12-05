package com.launchcode_u2.moonlit_backend.dtos;

public class UserLibraryDTO {
    Long usersId;
    Long cskillsId;

    public UserLibraryDTO(Long usersId, Long cskillsId) {
        this.usersId = usersId;
        this.cskillsId = cskillsId;
    }

    public Long getUsersId() {
        return usersId;
    }

    public void setUsersId(Long usersId) {
        this.usersId = usersId;
    }

    public Long getCskillsId() {
        return cskillsId;
    }

    public void setCskillsId(Long cskillsId) {
        this.cskillsId = cskillsId;
    }
}

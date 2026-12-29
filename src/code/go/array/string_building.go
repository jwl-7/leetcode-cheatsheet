import "strings"


func fn(strs []string) string {
    var ans strings.Builder

    for _, str := range strs {
        ans.WriteString(str)
    }

    return ans.String()
}

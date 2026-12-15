/*
 * Point d'entrée WebAssembly pour la démo « parseur » de minishell.
 * Appelle le VRAI code de parsing du projet (ft_parse_line + ft_tokenise),
 * sans rien exécuter : pas de fork, pas d'execve, pas de pipe.
 * Le résultat est renvoyé en JSON au JavaScript de la page.
 */
#include "minishell.h"

int	g_exit_status;

static const char	*g_types[] = {"NONE", "ARG", "FILE_IN", "HERE_DOC",
	"FILE_OUT", "FILE_OUT_SUR", "OPEN_FILE", "LIMITOR", "EXIT_FILE",
	"EXIT_FILE_RET", "QUOTE"};

/* Petit tampon JSON qui grandit au besoin. */
static char	*g_out;
static size_t	g_len;
static size_t	g_cap;

static void	put(const char *s)
{
	size_t	n;

	n = strlen(s);
	if (g_len + n + 1 > g_cap)
	{
		g_cap = (g_len + n + 1) * 2;
		g_out = realloc(g_out, g_cap);
	}
	memcpy(g_out + g_len, s, n + 1);
	g_len += n;
}

static void	put_str(const char *s)
{
	char	buf[8];

	put("\"");
	while (s && *s)
	{
		if (*s == '"' || *s == '\\')
		{
			buf[0] = '\\';
			buf[1] = *s;
			buf[2] = 0;
			put(buf);
		}
		else if ((unsigned char)*s < 0x20)
		{
			snprintf(buf, sizeof(buf), "\\u%04x", *s);
			put(buf);
		}
		else
		{
			buf[0] = *s;
			buf[1] = 0;
			put(buf);
		}
		s++;
	}
	put("\"");
}

/* Environnement fictif pour les expansions ($USER, $HOME…). */
void	demo_init(void)
{
	static char	*env[] = {"USER=visiteur", "HOME=/home/visiteur",
		"PATH=/usr/bin:/bin", "SCHOOL=42", "SHELL=minishell", NULL};

	ft_init_env(env);
	g_exit_status = 0;
}

const char	*demo_parse(const char *line)
{
	t_cmds	**cmds;
	t_cmds	*cur;
	t_token	*tok;
	int		i;
	int		ok;

	g_len = 0;
	put("{\"cmds\":[");
	/* ft_parse_line libère sa chaîne d'entrée : on lui passe une copie. */
	cmds = ft_parse_line(ft_strdup(line));
	ok = cmds && ft_tokenise(cmds);
	cur = ok ? *cmds : NULL;
	while (cur)
	{
		put("{\"tokens\":[");
		tok = cur->token ? *cur->token : NULL;
		while (tok)
		{
			put("{\"word\":");
			put_str(tok->word);
			put(",\"type\":");
			put_str(g_types[tok->type]);
			put(tok->next ? "}," : "}");
			tok = tok->next;
		}
		put("],\"args\":[");
		i = 0;
		while (cur->args && cur->args[i])
		{
			put_str(cur->args[i]);
			put(cur->args[++i] ? "," : "");
		}
		put(cur->next ? "]}," : "]}");
		cur = cur->next;
	}
	put(ok ? "],\"ok\":true}" : "],\"ok\":false}");
	fflush(stdout);
	return (g_out);
}
